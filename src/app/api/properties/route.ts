import { NextResponse } from "next/server";

const properties = [
  {
    id: "1",
    title: "Cozy Downtown Loft",
    price: 120,
    image: "/img1.jpg",
    location: "New York",
  },
  {
    id: "2",
    title: "Beach House",
    price: 200,
    image: "/img2.jpg",
    location: "Miami",
  },
  {
    id: "3",
    title: "Mountain Cabin",
    price: 150,
    image: "/img3.jpg",
    location: "Denver",
  },
];

export async function GET() {
  return NextResponse.json(properties);
}
