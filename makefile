COMPOSE_FILE=docker-compose.prod.yml
COMPOSE=docker compose -f $(COMPOSE_FILE)





.PHONY: up
up: 
	$(COMPOSE) up -d

.PHONY: down
down: 
	$(COMPOSE) down

.PHONY: logs
logs:
	$(COMPOSE) logs -f

.PHONY: build
build: 
	$(COMPOSE) build

.PHONY: rebuild
rebuild:
	$(COMPOSE) build --no-cache
	$(COMPOSE) up -d --force-recreate


.PHONY: migrate
migrate: 
	$(COMPOSE) exec backend npx prisma migrate deploy

.PHONY: seed
seed: 
	$(COMPOSE) exec backend npx prisma db seed

.PHONY: db-reset
db-reset: 
	$(COMPOSE) exec backend npx prisma migrate reset --force


.PHONY: shell-backend
shell-backend: 
	$(COMPOSE) exec backend /bin/sh

.PHONY: shell-frontend
shell-frontend: 
	$(COMPOSE) exec frontend /bin/sh

.PHONY: shell-nginx
shell-nginx: 
	$(COMPOSE) exec nginx /bin/sh

.PHONY: shell-postgres
shell-postgres: 
	$(COMPOSE) exec postgres /bin/sh

.PHONY: prune
prune: 
	docker system prune -a --volumes

