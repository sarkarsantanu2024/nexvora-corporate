import type { BsDetail } from "@/lib/business-solutions";
import web from "./web";
import growth from "./growth";
import design from "./design";
import ai from "./ai";
import docs from "./docs";
import edu from "./edu";
import tech from "./tech";
import store from "./store";

/** Service page words in bn, keyed by slug (same keys as the English BS_DETAILS). */
export const BS_DETAILS_BN: Record<string, BsDetail> = { ...web, ...growth, ...design, ...ai, ...docs, ...edu, ...tech, ...store };
