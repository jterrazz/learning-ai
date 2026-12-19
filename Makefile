.PHONY: build install lint fix test check
node_modules/.install: package-lock.json
	npm ci
	@touch node_modules/.install

install: node_modules/.install

build lint test: install
	npm run $@

fix: install
	npm run lint:fix

check: build lint test
