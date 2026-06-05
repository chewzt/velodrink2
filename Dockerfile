FROM alpine:latest
# 这一行：把原本存在你电脑里，且已经被你 push 到 GitHub 的文件直接复制进 Docker
COPY pocketbase /usr/local/bin/pocketbase
EXPOSE 8090
CMD ["pocketbase", "serve", "--http=0.0.0.0:8090"]