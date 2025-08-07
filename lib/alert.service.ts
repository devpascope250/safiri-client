import Swal from 'sweetalert2';

type AlertOptions = {
  title?: string;
  text?: string;
  html?: string;
  icon?: 'success' | 'error' | 'warning' | 'info' | 'question';
  confirmButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
  width?: string;
  padding?: string;
  customClass?: Record<string, string>;
};

class AlertService {
  private static baseOptions = {
    width: '24rem',
    padding: '1.5rem',
    background: 'white',
    backdrop: 'bg-gray-900/50',
    customClass: {
      container: 'backdrop-blur-sm',
      popup: '!rounded-xl !shadow-lg !p-0 !overflow-hidden',
      header: '!p-4 !pb-2',
      title: '!text-lg !font-semibold !text-gray-900',
      closeButton: '!text-gray-400 hover:!text-gray-600',
      icon: '!mt-4 !mx-auto !mb-0',
      htmlContainer: '!px-4 !py-2 !text-gray-600',
      actions: '!p-4 !pt-2 !gap-3',
      confirmButton: '!bg-blue-600 hover:!bg-blue-700 !text-white !font-medium !py-2 !px-4 !rounded-lg !text-sm',
      cancelButton: '!bg-gray-100 hover:!bg-gray-200 !text-gray-800 !font-medium !py-2 !px-4 !rounded-lg !text-sm',
    },
    buttonsStyling: false,
  };

  static fire(options: AlertOptions) {
    return Swal.fire({
      ...this.baseOptions,
      ...options,
      customClass: {
        ...this.baseOptions.customClass,
        ...options.width && { popup: `${this.baseOptions.customClass.popup} !w-[${options.width}]` },
        ...options.padding && { popup: `${this.baseOptions.customClass.popup} !p-[${options.padding}]` },
      },
    });
  }

  static success(message: string, title = 'Success') {
    return this.fire({
      title,
      text: message,
      icon: 'success',
      customClass: {
        confirmButton: '!bg-green-600 hover:!bg-green-700',
        icon: '!text-green-500',
      },
    });
  }

  static error(message: string, title = 'Error') {
    return this.fire({
      title,
      text: message,
      icon: 'error',
      customClass: {
        confirmButton: '!bg-red-600 hover:!bg-red-700',
        icon: '!text-red-500',
      },
    });
  }

  static confirm(options: AlertOptions) {
    return this.fire({
      title: 'Are you sure?',
      icon: 'question',
      text: "You won't be able to revert this!",
      showCancelButton: true,
      confirmButtonText: 'Confirm',
      cancelButtonText: 'Cancel',
      ...options,
      customClass: {
        confirmButton: '!bg-blue-600 hover:!bg-blue-700',
        cancelButton: '!bg-gray-100 hover:!bg-gray-200',
        icon: '!text-blue-500',
        ...options.customClass,
      },
    });
  }

  static toast(message: string, icon: AlertOptions['icon'] = 'success') {
    return Swal.fire({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      icon,
      title: message,
      width: 'auto',
      padding: '0.75rem 1.25rem',
      customClass: {
        popup: '!rounded-lg !shadow-md !p-0',
        icon: '!m-0 !mr-2',
        title: '!text-sm !font-medium !m-0 !p-0',
      },
    });
  }
}

export default AlertService;