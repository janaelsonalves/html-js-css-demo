IMAGE_NAME := html-js-css-demo
CONTAINER_NAME := html-js-css-demo
PORT := 8080
DOCKERFILE := Dockerfile

.PHONY: build up down logs clean

build:
	docker build -t $(IMAGE_NAME) -f $(DOCKERFILE) .

up: down build
	docker run -d --name $(CONTAINER_NAME) -p $(PORT):80 $(IMAGE_NAME)

down:
	-docker stop $(CONTAINER_NAME)
	-docker rm $(CONTAINER_NAME)

logs:
	docker logs -f $(CONTAINER_NAME)

clean: down
	-docker image rm $(IMAGE_NAME)
