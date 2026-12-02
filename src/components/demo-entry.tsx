import { DemoButton } from "./auth-forms";

export function DemoEntry() {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">Попробовать 365step</h1>
      <p className="mb-6 mt-2 text-sm text-muted">
        Сейчас доступен общий демо-аккаунт с готовым прогрессом, уроками и соревнованиями.
        Изменения могут сбрасываться. Не вводи личные данные.
      </p>
      <DemoButton className="w-full">Войти в демо-аккаунт</DemoButton>
    </>
  );
}
