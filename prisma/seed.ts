import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaultDocument } from "../src/lib/default-content";

const prisma = new PrismaClient();

async function main() {
  const password = process.env.ADMIN_PASSWORD || "change-me-admin";
  const passwordHash = await bcrypt.hash(password, 12);
  const payload = JSON.stringify(defaultDocument);

  await prisma.admin.upsert({
    where: { id: "admin" },
    update: { passwordHash },
    create: { id: "admin", passwordHash },
  });

  await prisma.site.upsert({
    where: { id: "main" },
    update: { draft: payload, published: payload },
    create: { id: "main", draft: payload, published: payload },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
