export const Schema = z.object({
  蓝忘机: z
    .object({
      孕期月数: z.coerce
        .number()
        .transform(value => _.clamp(Math.round(value), 0, 10))
        .prefault(0),
      距上次温养: z.coerce
        .number()
        .transform(value => Math.max(0, Math.round(value)))
        .prefault(0),
      心防: z.coerce
        .number()
        .transform(value => _.clamp(value, 0, 100))
        .prefault(80),
    })
    .prefault({}),
});

export type Schema = z.output<typeof Schema>;
