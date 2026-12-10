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
