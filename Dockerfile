FROM ghcr.io/pocketbase/pocketbase:latest
EXPOSE 8090
CMD ["pb", "serve", "--http=0.0.0.0:8090"]