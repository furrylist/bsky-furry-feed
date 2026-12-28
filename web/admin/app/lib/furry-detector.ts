import type { ProfileViewDetailed } from "@atproto/api/dist/client/types/app/bsky/actor/defs";
import { matchTerms } from "./util";
import { getThetaDeltaRegex, hasThetaDelta } from "theta-delta";

type ProfileViewMinimal = Pick<ProfileViewDetailed, "displayName"> &
  Pick<ProfileViewDetailed, "description"> &
  Pick<ProfileViewDetailed, "handle">;

export function isProbablyFurry(profile?: ProfileViewMinimal): boolean {
  if (!profile) {
    return false;
  }

  if (hasThetaDelta(profile.displayName || "", "extended")) {
    return true;
  }

  if (!profile.description) {
    return false;
  }

  const terms = [
    "furry",
    "furries",
    getThetaDeltaRegex("extended"),
    "therian",
    /\b[bp]up(py)?\b/,
    /\bfurs?\b/,
    "anthro",
    "canine",
    "feline",
    /bu?n+u*y/, // too good to not use
    "kemono",
    "furaffinity",
    "derg",
    /scal(y|ie)/,
    /gay (fur|dog|cat|wolf|fox)/,
    /(f|m)urr?suit/,
    /gr(e|a)ymuzzle/,
    /\b(co)?yote\b/,
    "kitsune",
    "hyena",
    /\byeen\b/,
    "otherkin",
    "protogen",
    "fluffy",
    "dog",
    "deer",
    /cat\b/,
    "wolf",
    "dragon",
    /\bsnep\b/,
    "critter",
    /jackal(ope)?\b/,
    "tiger",
    "otter",
    "kobold",
    "lion",
    "squirrel",
    /\bpaws?\b/,
    /\bbirb\b/,
    /\b(fur)?sona\b/,
    "cartoon animal",
    "lynx",
    "⨺⃝", // ugly variant of therian theta-delta
    "福瑞", // mandarin for furry
    "babyfur",
    "avali",
    "fennec fox",
    "floofer",
    "dingo",
    "sergal",
    /bat ?(girl|boy)/,
    /\bcorgi\b/,
    /\balpaca\b(?! farmer)/,
    "animal person",
    "yiff",
    "fursona",
    /\b(blfc|fwa|furciety|furcon|ane|confuzzled|furality|megaplex|eurofurence|denfur|furfare|pawsome|furfest)\b/,
  ];

  const description = [
    profile.displayName || "",
    profile.handle,
    profile.description,
  ]
    .map((s) => s.toLowerCase())
    .join(" ");

  return matchTerms(terms, description);
}

export function hasFurryHashtag(text: string): boolean {
  const regex =
    /#(furry|furries|furryart|fursona|fursuit|therian|pup(play)?\b|(baby|diaper)fur|yiff|anthro|otherkin|protogen)/i;
  return regex.test(text);
}
