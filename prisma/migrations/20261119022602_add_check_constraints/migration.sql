-- This is an empty migration.
-- Product
ALTER TABLE "Product"
ADD CONSTRAINT "Product_price_check" CHECK ("price" >= 0);

ALTER TABLE "Product"
ADD CONSTRAINT "Product_quantity_check" CHECK ("quantity" >= 0);

ALTER TABLE "Product"
ADD CONSTRAINT "Product_minStock_check" CHECK ("minStock" >= 0);

-- SupplyItem
ALTER TABLE "SupplyItem"
ADD CONSTRAINT "SupplyItem_quantity_check" CHECK ("quantity" > 0);

ALTER TABLE "SupplyItem"
ADD CONSTRAINT "SupplyItem_purchasePrice_check" CHECK ("purchasePrice" >= 0);

-- StockMovement
ALTER TABLE "StockMovement"
ADD CONSTRAINT "StockMovement_quantity_check" CHECK ("quantity" > 0);