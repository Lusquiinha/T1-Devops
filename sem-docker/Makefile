setup: create-envs build-back build-front


create-envs:
	cp ./back-consultoria/.env.example ./back-consultoria/.env
	cp ./front-consultoria/.env.example ./front-consultoria/.env

build-back:
	cd back-consultoria && npm install && npm run build

build-front:
	cd front-consultoria && npm install && npm run build

up:
	docker compose up -d
	cd back-consultoria && npm run start:prod &
	cd front-consultoria && npm run start &

down:
	docker compose down
	