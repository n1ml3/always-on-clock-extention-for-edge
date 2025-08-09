# Edge Clock Extension

A simple and elegant browser extension that displays a real-time clock in Microsoft Edge's toolbar.

## Features

- Live clock display in browser toolbar
- 12/24 hour time format support
- Clean and minimal design 
- Lightweight performance
- Customizable appearance

## Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/edge-clock-extension.git
```

2. Open Microsoft Edge and navigate to `edge://extensions/`
3. Enable "Developer mode" in the bottom left corner
4. Click "Load unpacked"
5. Select the extension directory
6. The clock will appear in your Edge toolbar

## Project Structure

```
edge-clock-extension/
├── manifest.json     # Extension manifest file
├── popup.html       # Clock display interface
├── popup.js        # Clock functionality 
├── script.js       # Background scripts
├── style.css      # Extension styling
└── readme.md      # Documentation
```

## Development

### Prerequisites
- Microsoft Edge browser
- Basic knowledge of HTML, CSS and JavaScript

### Making Changes
1. Edit `popup.html` to modify the clock display structure
2. Update `style.css` to customize the appearance
3. Modify `popup.js` to change clock functionality
4. Use `manifest.json` to configure extension settings

### Testing
1. Make your changes
2. Go to `edge://extensions/`
3. Click the refresh icon on your extension card
4. Test the updated functionality

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

Made with ❤️ by Nam Le

## Support

If you have any questions or run into issues, please open an issue on GitHub.

---

Feel free to customize this clock extension and make