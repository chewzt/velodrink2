FROM alpine:latest

# 1. 安装下载工具
RUN apk add --no-cache unzip wget ca-certificates

# 2. 强制指定下载一个绝对存在的固定版本 (v0.22.13)，避开所有 404 和 403 错误
RUN wget https://github.com/pocketbase/pocketbase/releases/download/v0.22.13/pocketbase_0.22.13_linux_amd64.zip -O /tmp/pb.zip \
    && unzip /tmp/pb.zip -d /usr/local/bin/ \
    && chmod +x /usr/local/bin/pocketbase \
    && rm /tmp/pb.zip

# 3. 开放端口并启动
EXPOSE 8090
CMD ["pocketbase", "serve", "--http=0.0.0.0:8090", "--dir=/pb_data"]