import { expect, test } from "@playwright/test";

test("abre uma rota interna diretamente, recarrega e navega sem cadastro", async ({
  page,
}) => {
  await page.goto("/sobre");
  expect(false, "Falha controlada para verificar a proteção de main em M1").toBe(true);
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
