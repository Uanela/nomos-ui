import {
  Select as ShadcnSelect,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./shadcn-ui/select.js";
import { twMerge } from "tailwind-merge";
import { AsteriskIcon, X } from "lucide-react";
import React from "react";
import {
  SelectContentProps,
  SelectGroupProps,
  SelectItemProps,
  SelectTriggerProps,
  SelectValueProps,
} from "@radix-ui/react-select";

export type SelectOption<T = string> = {
  value: T;
  label: React.ReactNode;
};

export type SelectProps<T = string> = {
  className?: string;
  label?: string;
  required?: boolean;
  showRequiredSign?: boolean;
  options: SelectOption<T>[];
  value?: T | T[];
  onChange?: (value: T | T[]) => void;
  placeholder?: string;
  multiple?: boolean;
  labelProps?: React.ComponentProps<"label">;
  triggerProps?: SelectTriggerProps;
  contentProps?: SelectContentProps;
  valueProps?: SelectValueProps;
  groupProps?: SelectGroupProps;
  itemProps?: SelectItemProps;
  error?: string;
  tip?: string;
};

/**
 * Customizable select dropdown with smart positioning and flexible styling
 * Supports both single and multiple selection
 */
export default function Select<T extends string = string>({
  className,
  label,
  required = false,
  showRequiredSign = false,
  options,
  value,
  onChange,
  placeholder,
  multiple = false,
  labelProps,
  triggerProps,
  contentProps,
  valueProps,
  groupProps,
  itemProps,
  error,
  tip,
}: SelectProps<T>) {
  const handleValueChange = (newValue: T) => {
    if (!multiple) {
      onChange?.(newValue);
      return;
    }

    const currentValues = Array.isArray(value) ? value : [];
    const isSelected = currentValues.includes(newValue);

    if (isSelected) {
      const filtered = currentValues.filter((v) => v !== newValue);
      onChange?.(filtered);
    } else {
      onChange?.([...currentValues, newValue]);
    }
  };

  const handleRemoveTag = (valueToRemove: T) => {
    if (!multiple || !Array.isArray(value)) return;

    const filtered = value.filter((v) => v !== valueToRemove);
    onChange?.(filtered);
  };

  const getSelectedLabels = () => {
    if (!multiple || !Array.isArray(value)) return null;

    return value
      .map((v) => options.find((opt) => opt.value === v))
      .filter(Boolean)
      .map((opt) => ({
        value: opt!.value,
        label: opt!.label,
      }));
  };

  if (multiple) {
    const selectedLabels = getSelectedLabels();

    return (
      <div className={twMerge("gap-1 grid w-full", className)}>
        {label && (
          <div className="flex flex-row items-center gap-1">
            <label
              {...labelProps}
              {...((labelProps?.htmlFor || triggerProps?.id) && {
                htmlFor: labelProps?.htmlFor || triggerProps?.id,
              })}
              className={twMerge("font-bold", labelProps?.className)}
            >
              {label}
            </label>
            {required && showRequiredSign && (
              <AsteriskIcon size={12} color="red" />
            )}
          </div>
        )}
        <ShadcnSelect value="" onValueChange={handleValueChange}>
          <SelectTrigger
            {...triggerProps}
            className={twMerge("w-full", triggerProps?.className)}
          >
            <div className="flex flex-wrap gap-2 flex-1">
              {selectedLabels && selectedLabels.length > 0 ? (
                selectedLabels.map((item) => (
                  <div
                    key={String(item.value)}
                    className="flex items-center gap-1 px-1 py-1 text-sm bg-blue-100 text-blue-800 rounded-md"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {item.label}
                    <X
                      size={14}
                      className="cursor-pointer hover:text-blue-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveTag(item.value);
                      }}
                    />
                  </div>
                ))
              ) : (
                <span
                  {...(valueProps as any)}
                  className={twMerge(
                    "text-muted-foreground",
                    valueProps?.className,
                  )}
                >
                  {placeholder !== undefined ? placeholder : `${label}...`}
                </span>
              )}
            </div>
          </SelectTrigger>
          <SelectContent {...contentProps} className={contentProps?.className}>
            <SelectGroup {...groupProps} className={groupProps?.className}>
              {options.map((option) => {
                const isSelected =
                  Array.isArray(value) && value.includes(option.value);
                return (
                  <SelectItem
                    {...itemProps}
                    key={itemProps?.key || String(option.value)}
                    value={option.value}
                    className={twMerge(
                      isSelected && "bg-blue-50",
                      itemProps?.className,
                    )}
                  >
                    {option.label}
                  </SelectItem>
                );
              })}
            </SelectGroup>
          </SelectContent>
        </ShadcnSelect>
        {tip && !error && (
          <p className="text-xs text-muted-foreground tip-message">{tip}</p>
        )}

        {error && (
          <p className="text-xs text-destructive error-message">*{error}</p>
        )}
      </div>
    );
  }

  return (
    <div className={twMerge("gap-1 grid w-full", className)}>
      {label && (
        <div className="flex flex-row items-center gap-1">
          <label
            {...labelProps}
            {...((labelProps?.htmlFor || triggerProps?.id) && {
              htmlFor: labelProps?.htmlFor || triggerProps?.id,
            })}
            className={twMerge("font-bold", labelProps?.className)}
          >
            {label}
          </label>
          {required && showRequiredSign && (
            <AsteriskIcon size={12} color="red" />
          )}
        </div>
      )}
      <ShadcnSelect
        value={value as T}
        onValueChange={onChange as (value: T) => void}
      >
        <SelectTrigger
          {...triggerProps}
          className={twMerge("w-full", triggerProps?.className)}
        >
          <SelectValue
            {...valueProps}
            placeholder={
              placeholder !== undefined ? placeholder : `${label}...`
            }
            className={valueProps?.className}
          />
        </SelectTrigger>
        <SelectContent {...contentProps} className={contentProps?.className}>
          <SelectGroup {...groupProps} className={groupProps?.className}>
            {options.map((option) => (
              <SelectItem
                {...itemProps}
                key={itemProps?.key || String(option.value)}
                value={option.value}
                className={itemProps?.className}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </ShadcnSelect>
      {tip && !error && (
        <p className="text-xs text-muted-foreground tip-message">{tip}</p>
      )}

      {error && (
        <p className="text-xs text-destructive error-message">*{error}</p>
      )}
    </div>
  );
}

