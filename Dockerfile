FROM alpine:latest
# 把文件复制进去
COPY pocketbase /usr/local/bin/pocketbase
# 给它赋予“可执行”的权限（最关键的一步！）
RUN chmod +x /usr/local/bin/pocketbase
EXPOSE 8090
CMD ["pocketbase", "serve", "--http=0.0.0.0:8090"]