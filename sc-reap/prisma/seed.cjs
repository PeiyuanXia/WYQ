const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const ports = [
  { id: "shanghai", name: "上海港", country: "中国", congestion: 20, weather: 10, political: 5 },
  { id: "shenzhen", name: "深圳港", country: "中国", congestion: 35, weather: 18, political: 8 },
  { id: "ningbo", name: "宁波舟山港", country: "中国", congestion: 28, weather: 16, political: 6 },
  { id: "los-angeles", name: "洛杉矶港", country: "美国", congestion: 85, weather: 30, political: 15 },
  { id: "rotterdam", name: "鹿特丹港", country: "荷兰", congestion: 55, weather: 22, political: 12 },
  { id: "hamburg", name: "汉堡港", country: "德国", congestion: 48, weather: 25, political: 14 },
  { id: "singapore", name: "新加坡港", country: "新加坡", congestion: 62, weather: 20, political: 10 }
];

const modes = [
  { id: "sea", name: "海运", weight: 1, description: "成本稳定，受港口拥堵影响较大" },
  { id: "air", name: "空运", weight: 0.85, description: "时效优势明显，受天气影响较大" },
  { id: "rail", name: "铁路", weight: 0.9, description: "跨境段受政策影响较大" }
];

async function main() {
  for (const port of ports) {
    await prisma.port.upsert({
      where: { id: port.id },
      update: port,
      create: port
    });
  }

  for (const mode of modes) {
    await prisma.transportMode.upsert({
      where: { id: mode.id },
      update: mode,
      create: mode
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
