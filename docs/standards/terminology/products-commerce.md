# Products & Commerce

Separate the identity and composition of a product from the way it is offered for sale.

| Term | Meaning | Typical use |
|---|---|---|
| product | Product | A product identity, whether finished, intermediate, or a component |
| finished_product | Finished product | A product that has completed its manufacturing process |
| part | Part or component | A component used in a product or sold independently |
| component | Component | A general term for an element of a larger whole |
| accessory | Accessory | An optional or supplementary item used with a product |
| spare_part | Spare part | A replacement component |
| merchandise | Merchandise or sales offering | Use only when the business domain distinguishes a sales listing from the underlying product |
| product_bundle | Product bundle | A sellable offer containing multiple products |
| inventory | Inventory | Stock quantity and availability |
| bill_of_materials | Bill of materials (BOM) | Components and quantities required to make a product |

## Recommended modeling approach

In many commerce systems, finished products and parts can both be sold. They should therefore not be separated merely because one is a finished item and the other is a component.

A flexible starting point is:

- product: shared product identity and attributes.
- product_type or a controlled type field: finished product, part, subassembly, or raw material.
- product_component: product composition, where a parent product uses component products.
- product_listing or merchandise: a sales offering, if the business needs to separate a product from its listing, price, or sales channel.
- product_bundle and product_bundle_item: a bundle and its contents, if bundles are sold as distinct offers.

Do not create every table automatically. If each product has exactly one simple listing, the product record may be sufficient. Choose merchandise only when it has a distinct business meaning in the application; it is not a universal synonym for product.
