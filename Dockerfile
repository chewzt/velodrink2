FROM alpine:latest
RUN apk add --no-cache unzip
# 下载并安装 PocketBase
ADD https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_linux_amd64.zip /tmp/pb.zip
RUN unzip /tmp/pb.zip -d /usr/local/bin/
EXPOSE 8090
CMD ["pocketbase", "serve", "--http=0.0.0.0:8090"]