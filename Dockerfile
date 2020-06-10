FROM registry.cn-zhangjiakou.aliyuncs.com/yunli_mid_platform/busybox:latest

ENV LANG=C.UTF-8

RUN set -eux && mkdir -p /opt/web/vjs-player

ADD packages/vjs-player-template/build/ /opt/web/vjs-player/

WORKDIR /