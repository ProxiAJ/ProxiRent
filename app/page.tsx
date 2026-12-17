import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">ProxiRent</h1>
      <p className="max-w-md text-lg text-muted-foreground">
        Find rentals near you anywhere in the US, with roommate shortlists and
        landlord listings.
      </p>
      <Button size="lg">Get started</Button>
    </main>
  );
}
