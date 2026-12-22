# Placeholder image that serves a static page, so `make acceptance` and CI work
# before the stack is chosen. The walking-skeleton issue replaces it.
FROM busybox:1.37
RUN mkdir -p /www && echo "ok" > /www/index.html
EXPOSE 8080
HEALTHCHECK --interval=2s --timeout=2s --retries=15 CMD wget -q -O /dev/null http://localhost:8080/ || exit 1
CMD ["httpd", "-f", "-p", "8080", "-h", "/www"]
