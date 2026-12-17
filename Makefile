.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1169 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1169 demo

grafico:
	./bin/ara1169 grafico > assets/grafico.svg

serve:
	./bin/ara1169 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1169 grafico > /tmp/ara1169-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1169-grafico-check.svg
	./bin/ara1169 demo > /dev/null
	./bin/ara1169 plan exemplo/plano.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
