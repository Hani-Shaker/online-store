'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

import { cn } from '../utils/helpers';

const ModalContext = React.createContext(null);
const ModalDepthContext = React.createContext(0);

const openModalStack = [];

function mergeRefs(...refs) {
    return (node) => {
        refs.forEach((ref) => {
            if (!ref) return;
            if (typeof ref === 'function') {
                ref(node);
            } else {
                ref.current = node;
            }
        });
    };
}

function Modal({
    open: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    closeOnOverlayClick = true,
    closeOnEscape = true,
    children,
}) {
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const triggerRef = React.useRef(null);
    const modalId = React.useId();
    const parentDepth = React.useContext(ModalDepthContext);
    const depth = parentDepth + 1;

    const isControlled = controlledOpen !== undefined;
    const open = isControlled ? controlledOpen : uncontrolledOpen;

    const setOpen = React.useCallback(
        (value) => {
            const nextValue = typeof value === 'function' ? value(open) : value;
            if (!isControlled) {
                setUncontrolledOpen(nextValue);
            }
            onOpenChange?.(nextValue);
        },
        [isControlled, open, onOpenChange]
    );

    React.useEffect(() => {
        if (!open) return;

        openModalStack.push(modalId);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event) => {
            if (
                event.key === 'Escape' &&
                closeOnEscape &&
                openModalStack[openModalStack.length - 1] === modalId
            ) {
                event.stopPropagation();
                setOpen(false);
                triggerRef.current?.focus?.();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            const index = openModalStack.lastIndexOf(modalId);
            if (index !== -1) {
                openModalStack.splice(index, 1);
            }
            if (openModalStack.length === 0) {
                document.body.style.overflow = previousOverflow;
            }
        };
    }, [open, modalId, closeOnEscape, setOpen]);

    return (
        <ModalDepthContext.Provider value={depth}>
            <ModalContext.Provider
                value={{
                    open,
                    setOpen,
                    triggerRef,
                    closeOnOverlayClick,
                    depth,
                }}
            >
                {children}
            </ModalContext.Provider>
        </ModalDepthContext.Provider>
    );
}

function ModalPortal({ children, container }) {
    if (typeof document === 'undefined') return null;
    return createPortal(children, container || document.body);
}

function ModalTrigger({ asChild, children, onClick, ref, ...props }) {
    const { open, setOpen, triggerRef } = React.useContext(ModalContext);

    const handleClick = (e) => {
        onClick?.(e);
        setOpen(true);
    };

    if (asChild && React.isValidElement(children)) {
        const childRef = children.props?.ref ?? children.ref;
        return React.cloneElement(children, {
            ...props,
            ref: mergeRefs(triggerRef, ref, childRef),
            'data-slot': 'modal-trigger',
            'data-state': open ? 'open' : 'closed',
            'aria-haspopup': 'dialog',
            'aria-expanded': open,
            onClick: (e) => {
                children.props.onClick?.(e);
                handleClick(e);
            },
        });
    }

    return (
        <button
            ref={mergeRefs(triggerRef, ref)}
            type="button"
            data-slot="modal-trigger"
            data-state={open ? 'open' : 'closed'}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={handleClick}
            {...props}
        >
            {children}
        </button>
    );
}

function ModalClose({ asChild, children, onClick, ref, ...props }) {
    const { setOpen } = React.useContext(ModalContext);

    const handleClick = (e) => {
        onClick?.(e);
        setOpen(false);
    };

    if (asChild && React.isValidElement(children)) {
        const childRef = children.props?.ref ?? children.ref;
        return React.cloneElement(children, {
            ...props,
            ref: mergeRefs(ref, childRef),
            'data-slot': 'modal-close',
            onClick: (e) => {
                children.props.onClick?.(e);
                handleClick(e);
            },
        });
    }

    return (
        <button
            ref={ref}
            type="button"
            data-slot="modal-close"
            onClick={handleClick}
            {...props}
        >
            {children}
        </button>
    );
}

const sizeVariants = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
    full: 'max-w-[95vw]',
};

function ModalContent({
    className,
    overlayClassName,
    size = 'md',
    showCloseButton = true,
    closeIcon,
    closeButtonClassName,
    container,
    children,
    ref,
    ...props
}) {
    const { open, setOpen, closeOnOverlayClick, depth } =
        React.useContext(ModalContext);

    if (!open) return null;

    return (
        <ModalPortal container={container}>
            <div
                data-slot="modal-overlay"
                data-state={open ? "open" : "closed"}
                style={{ zIndex: 40 + depth * 10 }}
                onPointerDown={(e) => {
                    if (e.target === e.currentTarget && closeOnOverlayClick) {
                        setOpen(false);
                    }
                }}
                className={cn(
                    "fixed inset-0 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px] animate-in fade-in-0 dark:bg-black/70",
                    overlayClassName
                )}
            >
                <div
                    ref={ref}
                    role="dialog"
                    aria-modal="true"
                    data-slot="modal-content"
                    data-state={open ? "open" : "closed"}
                    className={cn(
                        "relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-900 shadow-2xl animate-in fade-in-0 zoom-in-95 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",
                        sizeVariants[size] || size,
                        className
                    )}
                    {...props}
                >
                    {showCloseButton && (
                        <ModalClose
                            aria-label="Close modal"
                            className={cn(
                                "absolute top-4 right-4 z-10 rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:focus-visible:ring-neutral-600",
                                closeButtonClassName
                            )}
                        >
                            {closeIcon || <X className="size-5" />}
                        </ModalClose>
                    )}
                    {children}
                </div>
            </div>
        </ModalPortal>
    );
}

function ModalHeader({ className, ...props }) {
    return (
        <div
            data-slot="modal-header"
            className={cn(
                "flex flex-col gap-1 border-b border-neutral-200 p-5 pr-12 dark:border-neutral-800",
                className
            )}
            {...props}
        />
    );
}

function ModalTitle({ className, ...props }) {
    return (
        <h2
            data-slot="modal-title"
            className={cn(
                "text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-100",
                className
            )}
            {...props}
        />
    );
}

function ModalDescription({ className, ...props }) {
    return (
        <p
            data-slot="modal-description"
            className={cn(
                "text-xs text-neutral-500 dark:text-neutral-400",
                className
            )}
            {...props}
        />
    );
}

function ModalBody({ className, ...props }) {
    return (
        <div
            data-slot="modal-body"
            className={cn(
                "flex-1 space-y-6 overflow-y-auto p-5 text-neutral-700 dark:text-neutral-300",
                className
            )}
            {...props}
        />
    );
}

function ModalFooter({ className, ...props }) {
    return (
        <div
            data-slot="modal-footer"
            className={cn(
                "flex items-center justify-end gap-2 border-t border-neutral-200 bg-neutral-50 px-5 py-3.5 dark:border-neutral-800 dark:bg-neutral-950/60",
                className
            )}
            {...props}
        />
    );
}

export {
    Modal,
    ModalPortal,
    ModalTrigger,
    ModalClose,
    ModalContent,
    ModalHeader,
    ModalTitle,
    ModalDescription,
    ModalBody,
    ModalFooter,
};
