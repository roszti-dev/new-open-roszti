import { CircleOff, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { getData, getNameByCode } from "@/lib/open-roszti-helper";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;

  if (!code) {
    return (
      <div className="flex grow items-center justify-center p-6">
        <form className="flex w-full max-w-sm flex-col gap-4">
          <p className="font-bold font-extra text-3xl">Sign In</p>
          <div className="space-y-3">
            <Input
              type="text"
              name="code"
              placeholder="Enter your code"
              required
              minLength={6}
              pattern="(?=(?:.*[a-zA-Z]){4})(?=(?:.*\d){2}).{6,}"
              className="rounded-xl"
            />
            <p className="text-muted-foreground text-sm">
              Your RÖszTI code have been provided via email. If you forgot it,
              please get in contact with the VP of Administration.
            </p>
          </div>
          <Button className="rounded-xl">Submit</Button>
        </form>
      </div>
    );
  }

  const name = await getNameByCode(code || "LDRL85");

  const range = process.env.ROSZTI_SEMESTER_NAME || "2025-2026 tavasz";

  const data = await getData(range, name);

  const status = data
    .find((item) => item.event === "Státusz")
    ?.value.toString();
  const score = data
    .find((item) => item.event === "Elért pontszám")
    ?.value.toString();
  const activity = data
    .find((item) => item.event === "Szavazati jog / Aktivitás")
    ?.value.toString();

  return (
    <div className="flex grow flex-col p-6">
      <p className="whitespace-pre-wrap"></p>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-x-1.5 font-medium text-lg">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <User className="size-5 text-primary-foreground" />
          </div>
          <p className="font-extra font-semibold text-lg">{name}</p>
        </div>
        <p className="font-extra font-semibold text-lg text-primary dark:text-foreground">
          {range}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded-xl border bg-secondary/60 p-3 text-center">
          <p className="font-medium text-muted-foreground">Státusz</p>
          <p className="font-semibold text-3xl">{status}</p>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border bg-secondary/60 p-3 text-center">
          <p className="font-medium text-muted-foreground">Elért pontszám</p>
          <p className="font-semibold text-3xl">{score || "-"}</p>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border bg-secondary/60 p-3 text-center">
          <p className="font-medium text-muted-foreground">
            Szavazati jog / Aktivitás
          </p>
          <p className="font-semibold text-3xl">{activity}</p>
        </div>
      </div>
      <Separator className="mt-8 mb-6" />
      <p className="mb-4 font-semibold text-3xl">Events</p>
      {score !== undefined ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {data
            .filter(
              (item) =>
                item.event !== "Státusz" &&
                item.event !== "Elért pontszám" &&
                item.event !== "Szavazati jog / Aktivitás" &&
                item.event !== "Aktív tag" &&
                item.event !== "Részvételek száma" &&
                item.event !== "Tagszervezeti aktivitás összesen" &&
                item.event !== "Tagszervezeti tevékenység összesen" &&
                item.event !== "Workhard összesen" &&
                item.event !== "Playhard összesen" &&
                item.event !== "Külügyi betöltött tisztség pont összesen",
            )
            .map((item) => (
              <div
                key={item.event}
                className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/15 p-3"
              >
                <p className="font-semibold opacity-80">{item.event}</p>
                <p className="font-extra font-extrabold text-xl">
                  {item.value.toString()}
                </p>
              </div>
            ))}
        </div>
      ) : (
        <div className="flex grow flex-col items-center justify-center">
          <div className="flex size-18 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CircleOff className="size-10" />
          </div>
          <p className="mt-5 font-semibold text-2xl">No Activity</p>
          <p className="mt-1 w-full max-w-xs text-center text-muted-foreground">
            It seems you do not have any recorded activity this semester.
          </p>
        </div>
      )}
    </div>
  );
}
