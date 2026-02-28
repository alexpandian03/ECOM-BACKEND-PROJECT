-- CreateTable
CREATE TABLE "Product" (
    "product_id" TEXT NOT NULL,
    "product_title" TEXT NOT NULL,
    "product_description" TEXT NOT NULL,
    "product_rating" TEXT NOT NULL,
    "product_category" TEXT NOT NULL,
    "product_price" INTEGER NOT NULL,
    "product_discount" TEXT NOT NULL,
    "product_stocks" TEXT NOT NULL,
    "product_tags" TEXT[],
    "product_brand" TEXT NOT NULL,
    "product_sku" TEXT NOT NULL,
    "product_weight" TEXT NOT NULL,
    "product_dimensions" JSONB NOT NULL,
    "product_thumbnail" TEXT NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("product_id")
);

-- CreateTable
CREATE TABLE "Review" (
    "review_id" TEXT NOT NULL,
    "rating" TEXT NOT NULL,
    "comments" TEXT NOT NULL,
    "reviwer_name" TEXT NOT NULL,
    "reviwer_email" TEXT NOT NULL,
    "created_At" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_At" TIMESTAMP(3) NOT NULL,
    "product_id" TEXT NOT NULL,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("review_id")
);

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "Product"("product_id") ON DELETE RESTRICT ON UPDATE CASCADE;
