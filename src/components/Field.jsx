import { forwardRef } from "react";

// A labelled text input. forwardRef lets the parent form focus it (see ContactForm).
const Field = forwardRef(function Field({ label, id, ...inputProps }, ref) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} ref={ref} {...inputProps} />
    </div>
  );
});

export default Field;
