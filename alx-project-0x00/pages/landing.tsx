import React from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";

const Landing: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-xl font-extralight">Landing Page</h1>

      <div className="flex flex-col gap-6">
        <Card />
        <Card />
        <Card />
      </div>

      <div className="flex flex-wrap gap-4">
        <Button title="Small Btn" size="small" shape="rounded-sm" />
        <Button title="Medium Btn" size="medium" shape="rounded-md" />
        <Button title="Large Btn" size="large" shape="rounded-full" />
      </div>
    </div>
  );
};

export default Landing;