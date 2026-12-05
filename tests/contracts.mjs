import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const oc3 = path.join(root, "packages/opencart3/upload");
const theme = path.join(oc3, "catalog/view/theme/nordic_form/template");
let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    failed++;
    console.error("FAIL", msg);
  }
}

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

function balance(file, src) {
  const tokens = src.match(/\{%\s*(if|elseif|else|endif|for|endfor)\b/g) || [];
  const stack = [];
  tokens.forEach((raw) => {
    const t = raw.replace(/\{%\s*/, "").split(/\s/)[0];
    if (t === "if" || t === "for") stack.push(t);
    else if (t === "endif" || t === "endfor") {
      const open = t === "endif" ? "if" : "for";
      assert(stack.pop() === open, file + " mismatched " + t);
    }
  });
  assert(stack.length === 0, file + " unclosed " + stack.join(","));
}

for (const file of walk(theme).filter((f) => f.endsWith(".twig"))) {
  balance(path.relative(theme, file), fs.readFileSync(file, "utf8"));
}

const read = (rel) => fs.readFileSync(path.join(theme, rel), "utf8");
const header = read("common/header.twig");
const cart = read("common/cart.twig");
const search = read("common/search.twig");
const product = read("product/product.twig");
const checkout = read("checkout/checkout.twig");
const cartPage = read("checkout/cart.twig");
const filter = read("extension/module/filter.twig");
const footer = read("common/footer.twig");

assert(header.includes('id="wishlist-total"') && header.includes("<span>{{ text_wishlist }}</span>"), "wishlist span");
assert(header.includes("{{ cart }}") && header.includes("<header"), "cart inside header flow");
assert(search.includes('id="search"') && search.includes('name="search"') && search.includes("<button"), "search contract");
assert(header.includes("{{ search }}"), "search in header");
assert(cart.includes('id="cart"') && cart.includes('id="cart-total"') && cart.includes("<ul>") && cart.includes("cart.remove"), "mini cart");
assert(product.includes('id="button-cart"') && product.includes('id="product"') && product.includes('id="form-review"') && product.includes('id="button-review"') && product.includes('name="option['), "product ids");
assert(product.includes("thumbnails") && product.includes("{{ footer }}"), "product gallery + footer");
assert(checkout.includes("collapse-checkout-option") && checkout.includes("collapse-payment-address") && checkout.includes("collapse-shipping-address") && checkout.includes("collapse-shipping-method") && checkout.includes("collapse-payment-method") && checkout.includes("collapse-checkout-confirm") && checkout.includes('id="accordion"'), "checkout panels");
assert(cartPage.includes("quantity[{{ product.cart_id }}]"), "cart qty");
assert(filter.includes('id="button-filter"') && filter.includes('name="filter[]"'), "filter");
assert(read("common/currency.twig").includes("currency-select") && read("common/language.twig").includes("language-select"), "locale");
assert(footer.includes("nf-toasts") && footer.includes("nf-oneclick") && footer.includes("</body></html>"), "footer shell");
assert(!header.includes("stylesheet.css"), "no default stylesheet");
assert(header.includes("bootstrap.min.js") && !header.includes("bootstrap.min.css"), "bootstrap js only");

const admin = fs.readFileSync(path.join(oc3, "admin/controller/extension/theme/nordic_form.php"), "utf8");
const adminTwig = fs.readFileSync(path.join(oc3, "admin/view/template/extension/theme/nordic_form.twig"), "utf8");
const catalog = fs.readFileSync(path.join(oc3, "catalog/controller/extension/theme/nordic_form.php"), "utf8");
assert(admin.includes("catalog/view/*/before") && catalog.includes("&$output = null"), "event php8");
const keyBlock = admin.slice(admin.indexOf("function keys"), admin.indexOf("public function index"));
const keys = [...keyBlock.matchAll(/'([a-z0-9_]+)'\s*=>/g)].map((m) => m[1]);
assert(keys.length > 40, "keys parsed " + keys.length);
const formKeys = new Set([...adminTwig.matchAll(/theme_nordic_form_([a-z0-9_]+)/g)].map((m) => m[1]));
for (const m of adminTwig.matchAll(/\['([a-z0-9_]+)'\s*,/g)) formKeys.add(m[1]);
for (const m of adminTwig.matchAll(/\['(category|thumb|popup|product|additional|related|compare|wishlist|cart|location)'/g)) {
  formKeys.add("image_" + m[1] + "_width");
  formKeys.add("image_" + m[1] + "_height");
}
for (const key of keys) {
  assert(formKeys.has(key), "setting missing in form: " + key);
}
const explicit = ["radius", "menu_gap", "custom_css", "directory", "product_limit", "mega", "cart_style"];
for (const key of explicit) assert(adminTwig.includes("theme_nordic_form_" + key), "explicit " + key);

const lang = fs.readFileSync(path.join(oc3, "admin/language/en-gb/extension/theme/nordic_form.php"), "utf8");
for (const err of ["error_permission", "error_limit", "error_image_category", "error_image_thumb", "error_image_cart"]) {
  assert(lang.includes(err), "lang " + err);
}

const oc4 = path.join(root, "packages/opencart4");
assert(fs.existsSync(path.join(oc4, "install.json")), "oc4 install.json");
const startup = fs.readFileSync(path.join(oc4, "catalog/controller/startup/nordic_form.php"), "utf8");
assert(startup.includes("Opencart\\Catalog\\Controller\\Extension\\NordicForm\\Startup"), "oc4 namespace");
assert(startup.includes("extension/nordic_form/startup/nordic_form.event"), "oc4 event action");
const oc4header = fs.readFileSync(path.join(oc4, "catalog/view/template/common/header.twig"), "utf8");
assert(oc4header.includes('id="cart"') && oc4header.includes("{{ jquery }}") && oc4header.includes("script.href") && oc4header.includes("<main"), "oc4 header");
const oc4footer = fs.readFileSync(path.join(oc4, "catalog/view/template/common/footer.twig"), "utf8");
assert(oc4footer.includes("</main>") && oc4footer.includes("script.href"), "oc4 footer");
const oc4search = fs.readFileSync(path.join(oc4, "catalog/view/template/common/search.twig"), "utf8");
assert(oc4search.includes('name="search"') && oc4search.includes("{{ action }}"), "oc4 search");

const must3 = [
  "account/register.twig",
  "account/edit.twig",
  "account/forgotten.twig",
  "account/password.twig",
  "account/address_form.twig",
  "account/address_list.twig",
  "account/order_list.twig",
  "account/order_info.twig",
  "account/download.twig",
  "account/return_form.twig",
  "account/return_list.twig",
  "account/newsletter.twig",
  "account/reward.twig",
  "account/transaction.twig",
  "account/recurring_list.twig",
  "account/voucher.twig",
  "checkout/login.twig",
  "checkout/guest.twig",
  "checkout/guest_shipping.twig",
  "checkout/register.twig",
  "checkout/payment_address.twig",
  "checkout/shipping_address.twig",
  "checkout/payment_method.twig",
  "checkout/shipping_method.twig",
  "checkout/confirm.twig",
  "affiliate/register.twig",
  "extension/total/coupon.twig",
  "extension/total/voucher.twig",
  "extension/total/reward.twig",
  "extension/total/shipping.twig",
];
for (const rel of must3) assert(fs.existsSync(path.join(theme, rel)), "missing " + rel);
const guest = read("checkout/guest.twig");
assert(guest.includes('id="button-guest"') && guest.includes('id="account"') && guest.includes('name="email"'), "guest contract");
assert(read("checkout/register.twig").includes('id="button-register"'), "checkout register");
assert(read("checkout/payment_method.twig").includes('id="button-payment-method"'), "payment method");
assert(read("checkout/shipping_method.twig").includes('id="button-shipping-method"'), "shipping method");
assert(read("checkout/confirm.twig").includes("payment"), "confirm");
assert(read("account/register.twig").includes('name="firstname"') && read("account/register.twig").includes("{{ footer }}"), "account register");
assert(checkout.includes("nf-crumbs") && checkout.includes('id="accordion"'), "checkout frame");
assert(!walk(theme).some((f) => fs.readFileSync(f, "utf8").includes("{% include 'product/nf_card.twig'")), "no twig include of nf_card");

const oc4tpl = path.join(oc4, "catalog/view/template");
const routeBlock = startup.split("$override = array(")[1].split(");")[0];
const routes = [...routeBlock.matchAll(/'([a-z0-9_/]+)'/g)].map((m) => m[1]);
assert(routes.length >= 80, "oc4 routes " + routes.length);
for (const route of routes) {
  assert(fs.existsSync(path.join(oc4tpl, route + ".twig")), "oc4 template " + route);
}
const oc4product = fs.readFileSync(path.join(oc4tpl, "product/product.twig"), "utf8");
assert(oc4product.includes('id="button-cart"') && oc4product.includes('id="form-product"') && oc4product.includes('data-oc-toggle="ajax"'), "oc4 product ajax");
const oc4checkout = fs.readFileSync(path.join(oc4tpl, "checkout/checkout.twig"), "utf8");
assert(oc4checkout.includes('id="checkout-payment-method"') && oc4checkout.includes('id="checkout-confirm"') && oc4checkout.includes("nf-checkout"), "oc4 checkout");
assert(fs.readFileSync(path.join(oc4tpl, "account/login.twig"), "utf8").includes('data-oc-toggle="ajax"'), "oc4 login ajax");

if (failed) {
  console.error(failed + " failed");
  process.exit(1);
}
console.log("contracts ok", keys.length, "settings");
