# LIFE OS - Sistema Operacional de Vida

## Stack

- React + Vite
- TailwindCSS
- Zustand
- Recharts
- Lucide Icons
- Supabase (persistencia remota + login)

## Executar

```bash
npm install
npm run dev
```

## Configuracao Supabase

1. Crie um projeto no Supabase.
2. Execute o SQL de [schema.sql](c:\Users\10204728\OneDrive - EDP\Documents\Agendador\supabase\schema.sql) no SQL Editor.
3. Configure `.env`:

```bash
VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_PUBLIC
```

## Login Inicial (Admin)

- Login: `ismaelcaetano`
- Senha: `231197`
- Nome: `ismael caetano dono e adm do app`
- Role: `admin`

## Paginas

- Painel
- Planejador Diario
- Tarefas
- Rotinas
- Metas
- Revisao Semanal
- Analises de Vida
- Configuracoes

## Project Structure

```text
src/
  components/
    common/
      Card.jsx
      ProgressBar.jsx
      TaskPill.jsx
    dashboard/
      AreaWorkspaceCard.jsx
      InsightList.jsx
      KpiCard.jsx
      LevelProgress.jsx
      LifeScoreRing.jsx
  layout/
    AppLayout.jsx
    Sidebar.jsx
    Topbar.jsx
  pages/
    DashboardPage.jsx
    DailyPlannerPage.jsx
    TasksPage.jsx
    RoutinesPage.jsx
    GoalsPage.jsx
    WeeklyReviewPage.jsx
    LifeAnalyticsPage.jsx
    SettingsPage.jsx
  hooks/
    useLifeInsights.js
  store/
    useLifeStore.js
  utils/
    calculations.js
    constants.js
  charts/
    AreaTimeChart.jsx
    BalanceRadarChart.jsx
    WeeklyTrendChart.jsx
  mock/
    mockData.js
  App.jsx
  main.jsx
  index.css
```

## Observacao de Seguranca

Este MVP usa login em tabela propria (`app_users`) com senha simples, apenas para ambiente de teste.
Para producao, migre para Supabase Auth + hash de senha.
