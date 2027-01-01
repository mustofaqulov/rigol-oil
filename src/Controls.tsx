import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, ChevronDown, Plus } from "lucide-react";

export function Select({
  children,
  value,
  onChange,
  ...props
}: {
  children: ReactNode;
  value: string;
  onChange: (event: { target: { value: string } }) => void;
  "aria-label"?: string;
}) {
  const options = Children.toArray(children)
    .filter(isValidElement)
    .map((child) => {
      const p = child.props as { value?: string; children: ReactNode };
      return { value: p.value ?? String(p.children), label: p.children };
    });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  // aria-activedescendant keeps focus on the trigger, so scroll the list
  // itself when the keyboard highlights a row outside the visible area.
  useEffect(() => {
    if (!open) return;
    const list = root.current?.querySelector<HTMLDivElement>(".select-options");
    const option = list?.children.item(active);
    if (!list || !option) return;
    const listBounds = list.getBoundingClientRect();
    const optionBounds = option.getBoundingClientRect();
    const top = listBounds.top + list.clientTop;
    const bottom = top + list.clientHeight;
    if (optionBounds.top < top) list.scrollTop += optionBounds.top - top;
    else if (optionBounds.bottom > bottom)
      list.scrollTop += optionBounds.bottom - bottom;
  }, [open, active]);
  const show = () => {
    setActive(
      Math.max(
        0,
        options.findIndex((o) => o.value === value),
      ),
    );
    setOpen(true);
  };
  const choose = (index: number) => {
    onChange({ target: { value: options[index].value } });
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <div
      className="styled-select"
      ref={root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={trigger}
        role="combobox"
        aria-label={props["aria-label"]}
        aria-haspopup="listbox"
        aria-controls={id}
        aria-expanded={open}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (
            [
              "ArrowDown",
              "ArrowUp",
              "Home",
              "End",
              "Escape",
              "Enter",
              " ",
            ].includes(e.key)
          ) {
            e.preventDefault();
            if (e.key === "Escape") setOpen(false);
            else if (!open) show();
            else if (e.key === "Enter" || e.key === " ") choose(active);
            else
              setActive(
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? options.length - 1
                    : (active +
                        (e.key === "ArrowDown" ? 1 : -1) +
                        options.length) %
                      options.length,
              );
          }
        }}
      >
        <span>{options.find((o) => o.value === value)?.label}</span>
        <ChevronDown size={17} />
      </button>
      {open && (
        <div
          className="select-options"
          role="listbox"
          id={id}
          aria-label={props["aria-label"]}
        >
          {options.map((o, i) => (
            <div
              role="option"
              id={`${id}-${i}`}
              key={o.value}
              aria-selected={o.value === value}
              className={i === active ? "highlighted" : ""}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <span>{o.label}</span>
              {o.value === value && <Check size={17} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`faq-item ${open ? "is-open" : ""}`}>
      <h3>
        <button
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {question}
          <Plus size={22} />
        </button>
      </h3>
      <div id={id} className="faq-panel" inert={!open} aria-hidden={!open}>
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
