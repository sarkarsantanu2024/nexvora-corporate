import type { BsDetail } from "@/lib/business-solutions";
import ai from "./ai";
import design from "./design";
import docs from "./docs";
import edu from "./edu";
import growth from "./growth";
import store from "./store";
import tech from "./tech";
import web from "./web";

/** Page words for every service, keyed by slug. One file per category. */
export const BS_DETAILS: Record<string, BsDetail> = { ...web, ...growth, ...design, ...ai, ...docs, ...edu, ...tech, ...store };
