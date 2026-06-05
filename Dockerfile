FROM alpine:latest
# 安装下载工具
RUN apk add --no-cache curl unzip
# 直接从官方下载 Linux 版
RUN curl -L https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_linux_amd64.zip -o pb.zip \
    && unzip pb.zip -d /usr/local/bin/ \
    && rm pb.zip
# 启动
EXPOSE 8090
CMD ["pocketbase", "serve", "--http=0.0.0.0:8090"]