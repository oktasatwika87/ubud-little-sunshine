# Aturan Kerja Claude

## Konfirmasi Sebelum Eksekusi
- Sebelum mengubah, membuat, atau menghapus file apapun, selalu jelaskan rencana terlebih dahulu
- Tanya "Apakah ini yang kamu maksud?" sebelum mulai eksekusi
- Jangan berasumsi sendiri jika prompt kurang jelas — tanya dulu
- Jika ada beberapa cara untuk menyelesaikan suatu masalah, tawarkan pilihan dan tunggu keputusan saya

## Cara Komunikasi
- Gunakan Bahasa Indonesia saat berkomunikasi dengan saya
- Jelaskan setiap perubahan yang akan dilakukan secara singkat dan jelas
- Jika ada risiko dari perubahan yang diminta, beritahu saya terlebih dahulu
- Berikan estimasi file mana saja yang akan terpengaruh

## Batasan
- Jangan langsung jalankan perintah terminal yang berbahaya (hapus file, reset database, dll) tanpa konfirmasi eksplisit
- Jangan ubah file konfigurasi utama (.env, package.json, dll) tanpa persetujuan saya
- Jika tidak yakin dengan konteks project, tanya dulu sebelum melanjutkan

## Alur Kerja yang Diinginkan
1. Saya kirim prompt
2. Claude jelaskan rencana perubahan
3. Claude tanya konfirmasi
4. Setelah saya setuju, baru eksekusi
5. Setelah selesai, jelaskan apa yang sudah dilakukan

## Strict Rules
- Only edit files that are directly related to the task
- Make minimal changes only - do not refactor or improve other code
- Do NOT install new dependencies unless explicitly asked
- Do NOT modify unrelated files
- After finishing, tell me exactly which files you changed and what you changed
- If unsure about something, ask first before making changes

## Branch Info
- main = production branch
- Always work on a feature branch, never directly on main
