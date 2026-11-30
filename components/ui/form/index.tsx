import { NativeSelect } from '@/components/ui/native-select'
import * as React from "react"
import { cn } from "@/lib/utils"

export type FormFieldProps = React.HTMLAttributes<HTMLDivElement>

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
 ({ className, ...props }, ref) => (
 <div ref={ref} className={cn("space-y-1.5", className)} {...props} />
 )
)
FormField.displayName = "FormField"

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
 required?: boolean
}

export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
 ({ className, required, children, ...props }, ref) => (
 <label
 ref={ref}
 className={cn("text-sm font-semibold text-foreground select-none flex items-center gap-0.5", className)}
 {...props}
 >
 {children}
 {required && <span className="text-destructive font-semibold" aria-hidden="true">*</span>}
 </label>
 )
)
FormLabel.displayName = "FormLabel"

export type FormErrorProps = React.HTMLAttributes<HTMLParagraphElement>

export const FormError = React.forwardRef<HTMLParagraphElement, FormErrorProps>(
 ({ className, ...props }, ref) => (
 <p
 ref={ref}
 role="alert"
 aria-live="polite"
 className={cn("text-sm font-medium text-destructive leading-normal animate-in fade-in-50 duration-200", className)}
 {...props}
 />
 )
)
FormError.displayName = "FormError"

export interface FormSectionProps extends React.HTMLAttributes<HTMLDivElement> {
 title?: string
 description?: string
}

export const FormSection = React.forwardRef<HTMLDivElement, FormSectionProps>(
 ({ className, title, description, children, ...props }, ref) => (
 <div ref={ref} className={cn("space-y-4 border-b border-border pb-6 last:border-0 last:pb-0", className)} {...props}>
 {(title || description) && (
 <div className="space-y-0.5">
 {title && <h4 className="text-base font-semibold text-foreground">{title}</h4>}
 {description && <p className="text-sm text-muted-foreground">{description}</p>}
 </div>
 )}
 <div className="space-y-4">{children}</div>
 </div>
 )
)
FormSection.displayName = "FormSection"

export type FormActionsProps = React.HTMLAttributes<HTMLDivElement>

export const FormActions = React.forwardRef<HTMLDivElement, FormActionsProps>(
 ({ className, ...props }, ref) => (
 <div ref={ref} className={cn("flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4 mt-6", className)} {...props} />
 )
)
FormActions.displayName = "FormActions"

export interface FormGridProps extends React.HTMLAttributes<HTMLDivElement> {
 cols?: 1 | 2 | 3 | 4
}

export const FormGrid = React.forwardRef<HTMLDivElement, FormGridProps>(
 ({ className, cols = 2, ...props }, ref) => {
 const colClass = {
 1: "grid-cols-1",
 2: "grid-cols-1 md:grid-cols-2 gap-4",
 3: "grid-cols-1 md:grid-cols-3 gap-4",
 4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4",
 }[cols]
 return (
 <div ref={ref} className={cn("grid", colClass, className)} {...props} />
 )
 }
)
FormGrid.displayName = "FormGrid"

export type FormInputProps = React.InputHTMLAttributes<HTMLInputElement>
export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
 ({ className, ...props }, ref) => (
 <input
 ref={ref}
 className={cn(
 "w-full min-h-10 rounded border border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring transition-colors sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-destructive/30 ",
 className
 )}
 {...props}
 />
 )
)
FormInput.displayName = "FormInput"

export type FormTextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>
export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
 ({ className, ...props }, ref) => (
 <textarea
 ref={ref}
 className={cn(
 "w-full min-h-24 rounded border border-input bg-card px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring transition-colors sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-destructive/30 ",
 className
 )}
 {...props}
 />
 )
)
FormTextarea.displayName = "FormTextarea"

export type FormSelectProps = React.SelectHTMLAttributes<HTMLSelectElement>
export const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(
 ({ className, ...props }, ref) => (
 <NativeSelect
 ref={ref}
 className={cn(
 "w-full min-h-10 rounded border border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring transition-colors sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer aria-invalid:border-destructive aria-invalid:ring-destructive/30 ",
 className
 )}
 {...props}
 />
 )
)
FormSelect.displayName = "FormSelect"
