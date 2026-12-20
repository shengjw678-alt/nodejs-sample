# node-docker-example

Node.js + Docker 示例：使用 Express 实现一个斐波那契（Fibonacci）Web 服务，并通过 Dockerfile 将其容器化。

对应实验手册《云原生应用开发示例》。

## 本地运行

```bash
npm install
npm start
```

然后访问：<http://localhost:3000/fib?n=10>

## 构建并运行 Docker 镜像

```bash
docker build -t node-docker-example .
docker run -d -p 3000:3000 --name node-docker-example node-docker-example
```

## 目录结构

```
├── app.js            # 主程序：Express 斐波那契服务，监听 3000 端口
├── package.json      # Node.js 包配置文件（npm init -y 生成）
├── Dockerfile        # Docker 镜像构建文件
├── daocloud.yml      # DaoCloud 流程定义（测试阶段 + 构建阶段）
├── test/             # 冒烟测试
└── .github/workflows/  # GitHub Actions：推送后自动构建并发布 Docker 镜像
```
