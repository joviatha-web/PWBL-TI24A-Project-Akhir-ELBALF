require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const venues = require("../src/config/data/venues.json");

const prisma = new PrismaClient();

async function main() {
  for (const venue of venues) {
    await prisma.venue.upsert({
      where: { id: venue.id },
      create: venue,
      update: venue
    });
  }

  console.log(`Seed berhasil: ${venues.length} tempat kuliner tersedia.`);
}

main()
  .catch((error) => {
    console.error("Seed database gagal:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
