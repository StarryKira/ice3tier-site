import { Benchmarks } from "@/home/Benchmarks";
import { Console } from "@/home/Console";
import { Features } from "@/home/Features";
import { Get } from "@/home/Get";
import { Hero } from "@/home/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Benchmarks />
      <Console />
      <Get />
    </>
  );
}
