import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined in .env");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminName = process.env.ADMIN_NAME ?? "Warehouse Admin";
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before running the seed",
    );
  }

  if (adminPassword.length < 8) {
    throw new Error("ADMIN_PASSWORD must contain at least 8 characters");
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      passwordHash,
      role: "ADMIN",
      isActive: true,
    },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
      isActive: true,
    },
  });

  const categoryData = [
    { name: "Компьютерная техника", description: "Компьютеры и комплектующие" },
    { name: "Периферия", description: "Устройства ввода и вывода" },
    { name: "Сетевое оборудование", description: "Оборудование для сетей" },
  ];

  const categories = new Map<string, number>();

  for (const category of categoryData) {
    const savedCategory = await prisma.category.upsert({
      where: { name: category.name },
      update: { description: category.description },
      create: category,
    });

    categories.set(savedCategory.name, savedCategory.id);
  }

  const supplier = await prisma.supplier.upsert({
    where: { email: "supplier@example.com" },
    update: {
      name: "Тестовый поставщик",
      phone: "+77001234567",
      contactPerson: "Иван Иванов",
      address: "Алматы",
      isActive: true,
    },
    create: {
      name: "Тестовый поставщик",
      phone: "+77001234567",
      email: "supplier@example.com",
      contactPerson: "Иван Иванов",
      address: "Алматы",
      isActive: true,
    },
  });

  const products = [
    {
      name: "Механическая клавиатура",
      sku: "KB-001",
      description: "Тестовая механическая клавиатура",
      price: "25000.00",
      initialStock: 10,
      minStock: 3,
      categoryName: "Периферия",
    },
    {
      name: "Беспроводная мышь",
      sku: "MS-001",
      description: "Тестовая беспроводная мышь",
      price: "12000.00",
      initialStock: 20,
      minStock: 5,
      categoryName: "Периферия",
    },
    {
      name: "Монитор 27 дюймов",
      sku: "MN-001",
      description: "Тестовый монитор",
      price: "95000.00",
      initialStock: 5,
      minStock: 2,
      categoryName: "Компьютерная техника",
    },
    {
      name: "Маршрутизатор",
      sku: "RT-001",
      description: "Тестовый сетевой маршрутизатор",
      price: "42000.00",
      initialStock: 8,
      minStock: 2,
      categoryName: "Сетевое оборудование",
    },
    {
      name: "Оперативная память 16 GB",
      sku: "RAM-001",
      description: "Тестовый модуль оперативной памяти",
      price: "18000.00",
      initialStock: 12,
      minStock: 4,
      categoryName: "Компьютерная техника",
    },
  ];

  for (const product of products) {
    const categoryId = categories.get(product.categoryName);

    if (!categoryId) {
      throw new Error(`Category not found: ${product.categoryName}`);
    }

    const existingProduct = await prisma.product.findUnique({
      where: { sku: product.sku },
    });

    const savedProduct = await prisma.product.upsert({
      where: { sku: product.sku },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        minStock: product.minStock,
        categoryId,
        isActive: true,
      },
      create: {
        name: product.name,
        sku: product.sku,
        description: product.description,
        price: product.price,
        quantity: 0,
        minStock: product.minStock,
        categoryId,
        isActive: true,
      },
    });

    // Register opening stock only for products created by this seed run.
    // The balance and its movement are written atomically.
    if (!existingProduct && product.initialStock > 0) {
      await prisma.$transaction([
        prisma.product.update({
          where: { id: savedProduct.id },
          data: { quantity: product.initialStock },
        }),
        prisma.stockMovement.create({
          data: {
            productId: savedProduct.id,
            userId: admin.id,
            movementType: "ADJUSTMENT",
            direction: "INCREASE",
            quantity: product.initialStock,
            note: "Начальный остаток из seed.ts",
          },
        }),
      ]);
    }
  }

  console.log("Seed completed: admin, categories, supplier and products created.");
  console.log(`Admin email: ${adminEmail}`);
  console.log(`Supplier: ${supplier.name}`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
