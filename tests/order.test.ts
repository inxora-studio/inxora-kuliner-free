import assert from "node:assert/strict";
import test from "node:test";
import { getOrderMessage, getOrderUrl } from "../src/lib/order.ts";

test("demo tidak membuka kontak nyata walaupun nomor sudah diisi", () => {
  assert.equal(
    getOrderUrl({ demo: true, whatsapp: "081234567890" }, "Pesan contoh"),
    null,
  );
});

test("kontak kosong tetap memakai pratinjau saat demo dinonaktifkan", () => {
  assert.equal(
    getOrderUrl({ demo: false, whatsapp: "" }, "Pesan contoh"),
    null,
  );
});

test("pesanan menu diteruskan utuh ke WhatsApp pada mode usaha", () => {
  const message = getOrderMessage("Dapur & Rasa", "Nasi + Ayam");
  const href = getOrderUrl(
    { demo: false, whatsapp: "0812-3456-7890" },
    message,
  );
  assert.ok(href);
  const url = new URL(href);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/6281234567890");
  assert.equal(url.searchParams.get("text"), message);
  assert.ok(message.includes("Dapur & Rasa"));
  assert.ok(message.includes("Nasi + Ayam"));
});
