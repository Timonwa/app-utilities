/** A validator message: fixed text, or a function that builds it from the values the check
 *  compared (`({ minLength }) => …`). */
export type ValidationMessage<TDetails> = string | ((details: TDetails) => string);
