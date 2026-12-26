<p align="center">
  <a href="https://github.com/Serj-Kir/opencode-reborn">
    <picture>
      <source srcset=".github/assets/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-ornate-light.svg" alt="OpenCode Reborn logo">
    </picture>
  </a>
</p>
<p align="center">OpenCode Reborn — форк OpenCode с батчингом инструментов в стиле Codex и нативными инструментами по умолчанию.</p>
<p align="center">
  <a href="https://github.com/Serj-Kir/opencode-reborn/releases"><img alt="Release" src="https://img.shields.io/github/v/release/Serj-Kir/opencode-reborn?style=flat-square&label=release" /></a>
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/github/license/Serj-Kir/opencode-reborn?style=flat-square" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.ru.md">Русский</a>
</p>

---

## Что изменено в форке

OpenCode Reborn следит за [anomalyco/opencode](https://github.com/anomalyco/opencode) и фокусируется на цикле работы агента:

- **Нативные инструменты по умолчанию.** `full_codemode` теперь включается только явно, поэтому агент вызывает `shell`, `read`, `edit` и другие инструменты напрямую и может батчить независимые вызовы за один ход модели.
- **Батчинг shell-команд.** Инструмент `shell` принимает `commands: string[]` и выполняет команды последовательно за один вызов, возвращая общий вывод вместо отдельного хода модели на каждую команду.
- **Подсказки для батчинга в Code Mode.** Системные промпты, описания инструментов и каталог Code Mode направляют модель к объединению чтений, поиска и shell-команд в один скрипт или ход.
- **Поддержка форка.** Изолированные тестовые окружения используют английскую диагностику, палитра `stats` в CLI вычисляется при каждом рендере, а проверки релиза покрывают изменения форка.

Code Mode из upstream по-прежнему можно включить явно:

```bash
OPENCODE_FLAGS=full_codemode opencode
```

## Установка

### Готовый релиз

Скачайте последнюю headless-сборку для Linux x64 со страницы [Releases](https://github.com/Serj-Kir/opencode-reborn/releases):

```bash
curl -L -o opencode-linux-x64-headless.tar.gz \
  https://github.com/Serj-Kir/opencode-reborn/releases/download/v2.7.0-fork.9/opencode-linux-x64-headless.tar.gz
tar -xzf opencode-linux-x64-headless.tar.gz
install -m 755 opencode ~/.local/bin/opencode
opencode --version
```

Архив собран без Web UI. Сборки для других платформ можно собрать из исходников, как описано ниже.

### Windows x64

Скачайте последнюю headless-сборку для Windows x64 со страницы [Releases](https://github.com/Serj-Kir/opencode-reborn/releases):

```powershell
Invoke-WebRequest -Uri https://github.com/Serj-Kir/opencode-reborn/releases/download/v2.7.0-fork.9/opencode-windows-x64-headless.tar.gz -OutFile opencode-windows-x64-headless.tar.gz
tar -xzf opencode-windows-x64-headless.tar.gz
New-Item -ItemType Directory -Force "$env:USERPROFILE\.opencode\bin" | Out-Null
Move-Item -Force opencode.exe "$env:USERPROFILE\.opencode\bin\opencode.exe"
$env:Path = "$env:USERPROFILE\.opencode\bin;$env:Path"
opencode --version
```

Для x64-процессоров без AVX2 используйте `opencode-windows-x64-baseline-headless.tar.gz`. Для обоих архивов есть файлы `.sha256`.

### Из исходников

Требуется [Bun](https://bun.sh/) 1.4.4+.

```bash
bun install
bun run dev
```

Чтобы собрать standalone headless-бинарник CLI для текущей платформы:

```bash
cd packages/cli
OPENCODE_VERSION=2.7.0-fork.9 OPENCODE_CHANNEL=latest \
  bun run script/build.ts --single --skip-install --skip-web-ui
./dist/cli-$(uname -m)-*/bin/opencode --version
```

## Агенты

В OpenCode Reborn сохранены встроенные агенты:

- **build** — агент по умолчанию с полным доступом для разработки.
- **plan** — агент только для чтения для анализа и изучения кода; спрашивает разрешение перед shell-командами и по умолчанию запрещает редактирование файлов.
- **general** — сабагент для сложных поисков и многошаговых задач, вызывается через `@general`.

Подробнее об [agents](https://opencode.ai/docs/agents).

## Документация

Документация upstream подходит для большей части настроек и использования: [opencode.ai/docs](https://opencode.ai/docs).

Изменения форка перечислены в [release notes](https://github.com/Serj-Kir/opencode-reborn/releases) и [CHANGELOG.md](./CHANGELOG.md).

## Разработка

Запускайте тесты из каталогов пакетов, а не из корня репозитория:

```bash
cd packages/core && bun run test
cd packages/cli && bun test test/stats.test.ts
```

Полный lint и typecheck из корня: `bun run check`.

## Upstream

Репозиторий основан на [anomalyco/opencode](https://github.com/anomalyco/opencode). Авторы и мейнтейнеры upstream сохраняют заслуги за оригинальный проект. Этот форк не связан с командой OpenCode и не одобрен ею.

## Вклад

Перед отправкой pull request прочитайте [CONTRIBUTING.md](./CONTRIBUTING.md). Изменения форка должны сохранять существующую структуру пакетов и соглашения об изоляции тестов.

## Лицензия

MIT — см. [LICENSE](./LICENSE).
