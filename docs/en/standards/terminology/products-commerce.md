# Products & Commerce

Separate a product's identity and composition from the way it is offered for sale.

| Term | Meaning | Typical use |
|---|---|---|
| product | Product | Shared identity for finished goods, parts, subassemblies, and other product items |
| finished_product | Finished product | A product that has completed its manufacturing process; often a product type, not necessarily a separate entity |
| part | Part or component | A component used in a product or sold independently |
| component | Component | A general term for an element of a larger whole |
| accessory | Accessory | An optional or supplementary item used with a product |
| spare_part | Spare part | A replacement component |
| merchandise | Merchandise or sales offering | Use only when the domain distinguishes a sales listing from the underlying product |
| product_bundle | Product bundle | A sellable offer containing multiple products |
| inventory | Inventory | Stock quantity and availability |
| bill_of_materials | Bill of materials (BOM) | Components and quantities required to make a product |

## Distinguish three concepts

| Concept | Example | Meaning |
|---|---|---|
| Product identity | Product A, Part B | What the item is |
| Product composition | Product A consists of Part B and Part C | What is used to make or assemble it |
| Sales offering | Product A alone, Part B alone, or A+B+C as a package | What the customer can buy |

A finished product and a part may both be sold independently. Therefore, do not create separate `finished_product` and `part` entity tables solely because their roles differ. A shared `product` entity with a controlled `product_type` is often more flexible.

## Recommended starting model

- `product`: shared product identity and common attributes.
- `product_type`: controlled kinds such as finished product, part, subassembly, or raw material, when type needs independent management.
- `product_component`: parent-to-component relationship and quantity for product composition.
- `product_listing`: sales-channel, price, and listing information when it has a separate lifecycle.
- `product_bundle` and `product_bundle_item`: a distinct bundle offer and its contents, when bundles are managed as sellable units.

Do not create every table automatically. If a product has one simple sales record, the `product` table may be sufficient. Use `merchandise` only when it has a distinct business meaning; it is not a universal synonym for `product`.

## Composition is not a sales bundle

A bill of materials describes what is used to manufacture or assemble a product. A sales bundle describes what a customer receives in a particular offer. Model these separately when their rules, pricing, or lifecycles differ.
