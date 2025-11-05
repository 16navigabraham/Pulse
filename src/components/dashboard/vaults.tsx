import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { vaultsData } from "@/lib/data";

export function Vaults() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vaults</CardTitle>
        <CardDescription>Your balances in Raindex vaults.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {vaultsData.map((vault, index) => (
          <div key={vault.id}>
            <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-4">
              <div className="flex items-center gap-4">
                <Image
                  src={vault.image.imageUrl}
                  alt={`${vault.token} logo`}
                  width={40}
                  height={40}
                  className="rounded-full"
                  data-ai-hint={vault.image.imageHint}
                />
                <div>
                  <p className="font-semibold">{vault.name}</p>
                  <p className="text-sm text-muted-foreground">{vault.token}</p>
                </div>
              </div>
              <div className="text-left md:text-center">
                <p className="text-sm text-muted-foreground">Balance</p>
                <p className="font-mono font-semibold">
                  ${vault.balance.toLocaleString()}
                </p>
              </div>
              <div className="text-left md:text-center">
                <p className="text-sm text-muted-foreground">APY</p>
                <p className="font-semibold text-success">{vault.apy}%</p>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline">Deposit</Button>
                <Button variant="secondary">Withdraw</Button>
              </div>
            </div>
            {index < vaultsData.length - 1 && <Separator className="mt-6" />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
