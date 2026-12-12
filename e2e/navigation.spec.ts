import { expect, test } from "@playwright/test";

test("abre uma rota interna diretamente, recarrega e navega sem cadastro", async ({
  page,
}) => {
  await page.goto("/sobre");
  await expect(
    page.getByRole("heading", { name: "Sobre o RepoAcademy" }),
  ).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Sobre o RepoAcademy" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Voltar ao início" }).click();
  await expect(
    page.getByRole("heading", { name: "RepoAcademy", exact: true }),
  ).toBeVisible();

  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "Sobre o RepoAcademy" }),
  ).toBeVisible();
});

test("persiste tema explícito e retorna ao tema do sistema", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/configuracoes");
  const theme = page.getByLabel("Tema visual");
  await expect(theme).toHaveValue("system");
  await theme.selectOption("light");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await page.reload();
  await expect(theme).toHaveValue("light");
  await theme.selectOption("dark");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await theme.selectOption("system");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light dark");
});

test("identifica a versão beta e oferece acesso ao aviso e às licenças", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByText("Beta · v1.0.0-beta.1", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Sobre o projeto" }).click();
  const notices = await page
    .getByRole("link", { name: "Licenças e avisos de terceiros" })
    .getAttribute("href");
  expect(notices).toBeTruthy();
  const response = await page.request.get(notices!);
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain("react@");
  await page.getByRole("link", { name: "Privacidade" }).click();
  await expect(
    page.getByRole("heading", { name: "Privacidade" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "formulário privado de vulnerabilidades" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/RepoAcademy/repoacademy-web/security/advisories/new",
  );
});
