// SPDX-License-Identifier: MIT
// The item layer's own strings, under "item." (an item can override any of them in its messages).
export default {
  en: {
    item: {
      operator: 'Operator', consoleSession: 'StreamOS console session', about: 'About', signOut: 'Sign out', refresh: 'Refresh',
      language: 'Language', retry: 'Try again', loading: 'Loading…', empty: 'Nothing here yet', error: 'Something went wrong',
      offline: 'The App Host does not answer: the figures may be out of date.', save: 'Save', saved: 'Saved', cancel: 'Cancel',
      create: 'Create', edit: 'Edit', delete: 'Delete', close: 'Close', search: 'Search', filters: 'Filters', clear: 'Clear',
      all: 'All', yes: 'Yes', no: 'No', actions: 'Actions', details: 'Details', confirmDelete: 'Delete {name}? This cannot be undone.',
      required: 'Required', sample: 'SAMPLE',
      signIn: {
        hello: 'Hello', welcome: 'Sign in to continue', title: 'Sign in', token: 'API token', tokenHint: 'Paste an API token',
        tokenHelp: 'Signed in to the StreamOS console on this server? This page uses that session: reload it after you sign in there.',
        openConsole: 'Open the StreamOS console', submit: 'Sign in', wrongToken: 'This token is not accepted',
        notEnough: 'This token is not allowed to make changes here', open: 'Sign in', signedIn: 'Signed in', skip: 'Continue without signing in',
        email: 'Email', emailHint: 'you@example.com', password: 'Password', passwordHint: 'Your password', forgot: 'Forgot password?',
        noAccount: 'No account yet?', signUp: 'Create an account', haveAccount: 'Already have an account?', back: 'Back',
        badEmail: 'Enter a valid email address', shortPassword: 'At least {n} characters'
      },
      signUp: {
        title: 'Create an account', welcome: 'It takes a minute', name: 'Name', nameHint: 'Your name', confirm: 'Confirm password',
        mismatch: 'The passwords differ', consent: 'I agree to the terms and the privacy policy', consentNeeded: 'Agree to continue', submit: 'Create account'
      },
      forgot: { title: 'Reset your password', welcome: 'We send a link to your email', submit: 'Send the link', sent: 'If the address has an account, a link is on its way.' },
      aboutPage: {
        title: 'About', subtitle: 'What this app does, its version and its licence', what: 'What it does', version: 'Version',
        id: 'App id', licence: 'Licence', edition: 'Edition', pro: 'Pro', free: 'Free', uptime: 'Running for', vendor: 'Publisher',
        docs: 'Documentation', runtime: 'Runtime', host: 'StreamOS App Host'
      },
      licence: {
        'not-required': 'Not required', valid: 'Valid', grace: 'Grace period', expired: 'Expired', invalid: 'Invalid', missing: 'Missing'
      },
      settings: { title: 'Settings', caption: 'How this app works on this server' },
      table: { rows: '{n} rows', page: 'Page' }
    }
  },
  vi: {
    item: {
      operator: 'Người vận hành', consoleSession: 'Phiên console StreamOS', about: 'Giới thiệu', signOut: 'Đăng xuất', refresh: 'Làm mới',
      language: 'Ngôn ngữ', retry: 'Thử lại', loading: 'Đang tải…', empty: 'Chưa có gì', error: 'Đã có lỗi',
      offline: 'App Host không trả lời: số liệu có thể đã cũ.', save: 'Lưu', saved: 'Đã lưu', cancel: 'Hủy',
      create: 'Tạo mới', edit: 'Sửa', delete: 'Xóa', close: 'Đóng', search: 'Tìm kiếm', filters: 'Bộ lọc', clear: 'Xóa lọc',
      all: 'Tất cả', yes: 'Có', no: 'Không', actions: 'Thao tác', details: 'Chi tiết', confirmDelete: 'Xóa {name}? Không thể hoàn tác.',
      required: 'Bắt buộc', sample: 'MẪU',
      signIn: {
        hello: 'Xin chào', welcome: 'Đăng nhập để tiếp tục', title: 'Đăng nhập', token: 'Mã API', tokenHint: 'Dán một mã API',
        tokenHelp: 'Đã đăng nhập console StreamOS trên máy chủ này? Trang này dùng phiên đó: tải lại trang sau khi đăng nhập ở console.',
        openConsole: 'Mở console StreamOS', submit: 'Đăng nhập', wrongToken: 'Mã này không được chấp nhận',
        notEnough: 'Mã này không được phép thay đổi ở đây', open: 'Đăng nhập', signedIn: 'Đã đăng nhập', skip: 'Tiếp tục mà không đăng nhập',
        email: 'Email', emailHint: 'ban@vidu.com', password: 'Mật khẩu', passwordHint: 'Mật khẩu của bạn', forgot: 'Quên mật khẩu?',
        noAccount: 'Chưa có tài khoản?', signUp: 'Tạo tài khoản', haveAccount: 'Đã có tài khoản?', back: 'Quay lại',
        badEmail: 'Nhập một địa chỉ email hợp lệ', shortPassword: 'Ít nhất {n} ký tự'
      },
      signUp: {
        title: 'Tạo tài khoản', welcome: 'Chỉ mất một phút', name: 'Họ tên', nameHint: 'Tên của bạn', confirm: 'Nhập lại mật khẩu',
        mismatch: 'Hai mật khẩu không khớp', consent: 'Tôi đồng ý với điều khoản và chính sách quyền riêng tư', consentNeeded: 'Cần đồng ý để tiếp tục', submit: 'Tạo tài khoản'
      },
      forgot: { title: 'Đặt lại mật khẩu', welcome: 'Chúng tôi gửi đường dẫn tới email của bạn', submit: 'Gửi đường dẫn', sent: 'Nếu địa chỉ này có tài khoản, đường dẫn đang được gửi.' },
      aboutPage: {
        title: 'Giới thiệu', subtitle: 'Ứng dụng làm gì, phiên bản và giấy phép', what: 'Ứng dụng làm gì', version: 'Phiên bản',
        id: 'Mã ứng dụng', licence: 'Giấy phép', edition: 'Phiên bản bán', pro: 'Pro', free: 'Miễn phí', uptime: 'Đã chạy', vendor: 'Nhà phát hành',
        docs: 'Tài liệu', runtime: 'Nền tảng', host: 'StreamOS App Host'
      },
      licence: {
        'not-required': 'Không cần', valid: 'Hợp lệ', grace: 'Đang gia hạn', expired: 'Hết hạn', invalid: 'Không hợp lệ', missing: 'Chưa có'
      },
      settings: { title: 'Cài đặt', caption: 'Cách ứng dụng hoạt động trên máy chủ này' },
      table: { rows: '{n} dòng', page: 'Trang' }
    }
  }
}
