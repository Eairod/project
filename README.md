# Business Plan Project Dashboard (estilo MS Project)

Dashboard interativo (static site) para acompanhar as tarefas do Business Plan.

## O que tem
- Tabela estilo Project (edite direto nas células)
- Gantt por **dias úteis**
- KPIs (total, concluídas, % concluído, início/fim planejado, esforço)
- Auto-schedule (sequencial) + *Cascade* (recalcula tarefas seguintes)
- Arrastar barra no Gantt: mover tarefa
- Arrastar alça direita: mudar duração
- Import/Export JSON + Export CSV
- Persistência via `localStorage` (sem backend)

## Como rodar localmente
Abra o arquivo `index.html` no navegador.

> Dica: se seu navegador implicar com módulos (alguns não gostam de `file://`), sirva com um servidor estático.

### Opção 1: Python
```bash
cd project-dashboard
python -m http.server 8080
```
Acesse `http://localhost:8080`.

### Opção 2: Node
```bash
npx serve .
```

## Como publicar
Qualquer host de site estático serve.

### Netlify (mais simples)
1. Arraste a pasta `project-dashboard` no Netlify.
2. Pronto.

### GitHub Pages
1. Suba os arquivos no repositório.
2. Settings → Pages → Deploy from branch.

## Importar tarefas
Use **Export JSON** para salvar e **Import JSON** para carregar.

## Notas
- O scheduling é **sequencial** (não é um engine completo de dependências tipo MS Project). A coluna `Depends` está lá para documentação e para seu uso.
- Se você quiser um motor de dependências real (critical path, FS/SS/FF, etc.), dá para evoluir, mas aí já é outro nível de sofrimento.
