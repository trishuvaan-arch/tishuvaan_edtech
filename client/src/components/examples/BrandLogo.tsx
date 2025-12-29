import { BrandLogo } from "../BrandLogo";

export default function BrandLogoExample() {
  return (
    <div className="flex flex-col gap-4">
      <BrandLogo size="sm" />
      <BrandLogo size="md" />
      <BrandLogo size="lg" />
    </div>
  );
}
