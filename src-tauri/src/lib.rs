#[tauri::command]
fn process_data(field1: String, field2: String) -> String {
    format!("Field 1: {} | Field 2: {}", field1, field2)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![process_data])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
