#!/usr/bin/env python3
"""Checks that tests and docs/spec.md agree on acceptance checks (AC-n).

Always fails when a tracked file outside docs/ names an AC ID the spec does
not define, or one the spec marks retired.
--base REF  also fails when an AC that had a test at REF has none now.
--strict    also fails when an automated, non-retired AC has no test.
"""
import argparse
import re
import subprocess
import sys

SPEC = "docs/spec.md"
DEFINITION = re.compile(r"^\s*[-*]\s+\*\*AC-(\d+)\*\*(.*)$")
REFERENCE = re.compile(r"\bAC-(\d+)\b")
# Where tests can't live: the spec and other docs, Markdown, CI config, this script.
EXCLUDE = [":!docs", ":!*.md", ":!.github", ":!scripts/spec_parity.py"]


def git(*args):
    result = subprocess.run(["git", *args], capture_output=True, text=True)
    if result.returncode not in (0, 1):  # git grep exits 1 when nothing matches
        sys.exit(f"spec-parity: git {' '.join(args)} failed: {result.stderr.strip()}")
    return result.stdout


def parse_spec(text):
    checks = {}
    for line in text.splitlines():
        match = DEFINITION.match(line)
        if match:
            rest = match.group(2).lower()
            kind = "retired" if "(retired)" in rest else "manual" if "(manual" in rest else "automated"
            checks[int(match.group(1))] = kind
    return checks


def references(ref=None):
    # Without a ref, also search new files that aren't committed yet.
    args = ["grep", "-I", "-o", "-w", "-E"] + ([] if ref else ["--untracked"]) + ["-e", "AC-[0-9]+"] + ([ref] if ref else [])
    found = {}
    # Each line is "path:AC-3", or "REF:path:AC-3" when grepping a ref.
    for line in git(*args, "--", ".", *EXCLUDE).splitlines():
        parts = line.split(":")
        number = int(REFERENCE.search(parts[-1]).group(1))
        found.setdefault(number, set()).add(parts[1] if ref else parts[0])
    return found


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--base")
    parser.add_argument("--strict", action="store_true")
    options = parser.parse_args()

    try:
        with open(SPEC, encoding="utf-8") as spec:
            checks = parse_spec(spec.read())
    except FileNotFoundError:
        sys.exit(f"spec-parity: {SPEC} not found")

    covered = references()
    errors, notes = [], []

    for number, files in sorted(covered.items()):
        where = ", ".join(sorted(files))
        if number not in checks:
            errors.append(f"AC-{number} is named in {where} but not defined in {SPEC}")
        elif checks[number] == "retired":
            errors.append(f"AC-{number} is retired but still named in {where}")

    if options.base:
        for number in sorted(references(options.base)):
            if number not in covered and checks.get(number) != "retired":
                errors.append(f"AC-{number} had a test at {options.base} and has none now")

    uncovered = [n for n, kind in sorted(checks.items()) if kind == "automated" and n not in covered]
    for number in uncovered:
        (errors if options.strict else notes).append(f"AC-{number} has no test yet")

    automated = sum(1 for kind in checks.values() if kind == "automated")
    print(f"spec-parity: {automated - len(uncovered)}/{automated} automated checks have tests")
    for note in notes:
        print(f"  note: {note}")
    for error in errors:
        print(f"  FAIL: {error}")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
