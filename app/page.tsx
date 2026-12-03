import Shell from "@/components/site/Shell";
import { Hero } from "@/components/home/Hero"; import Pillars from "@/components/home/Pillars";
import SolutionsTabs from "@/components/home/SolutionsTabs"; import Customers from "@/components/home/Customers";
import Foundations from "@/components/home/Foundations"; import Resources from "@/components/home/Resources"; import CTA from "@/components/home/CTA";
export default function Home() {
  return (<Shell banner><Hero /><Pillars /><SolutionsTabs /><Customers /><Foundations /><Resources /><CTA /></Shell>);
}
