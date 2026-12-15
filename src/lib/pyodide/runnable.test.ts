import { describe, expect, it } from "vitest";
import { unavailableModule } from "./runnable";

describe("browser runtime availability", () => {
  it("flags third-party imports", () => {
    expect(unavailableModule("import fastapi")).toBe("fastapi");
    expect(unavailableModule("from psycopg import connect")).toBe("psycopg");
    expect(unavailableModule("from pandas.core import frame")).toBe("pandas");
  });

  it("allows the standard library", () => {
    expect(
      unavailableModule("import json\nfrom pathlib import Path"),
    ).toBeNull();
  });

  it("leaves unknown project modules alone", () => {
    expect(unavailableModule("from geometry import Point")).toBeNull();
  });

  it("finds imports inside functions", () => {
    expect(unavailableModule("def f():\n    import requests\n")).toBe(
      "requests",
    );
  });

  it("flags framework fragments without imports", () => {
    expect(unavailableModule('@app.get("/health")\ndef health(): ...')).toBe(
      "fastapi",
    );
    expect(unavailableModule("class Order(BaseModel):\n    pass")).toBe(
      "fastapi",
    );
  });
});
