import { readdir } from "node:fs/promises";
import path from "node:path";

async function inspectDirectory(directoryPath: string) {
    const entries = await readdir(directoryPath, { withFileTypes: true });

    const files = entries.filter((entry) => entry.isFile());

    const plan: Record<Category, string[]> = {
        Documents: [],
        Images: [],
        Text: [],
        Archives: [],
        Other: []
    };

    console.log("\nScanning directory:", directoryPath);
    console.log(`\nFiles found: ${files.length}\n`);

    for (const file of files) {
        const extension = path.extname(file.name).toLowerCase();
        const category = extensionCategories[extension] ?? "Other";

        plan[category].push(file.name);

    }

    console.log("\nORGANISATION PLAN");
    console.log("=================");

    for (const category of Object.keys(plan) as Category[]) {
        console.log(`\n${category}/`);

        for (const fileName of plan[category]) {
            console.log(`  ${path.join(category, fileName)}`);
        }
    }
}

console.log("================================");
console.log("          DEV-TIDY CLI          ");
console.log("================================");


const args = process.argv.slice(2);
const targetDirectory = args[0] ?? "./";

function hasErrorCode(error: unknown): error is NodeJS.ErrnoException {
    return (
        error instanceof Error &&
        "code" in error &&
        typeof error.code === "string"
    );
}


type Category = "Documents" | "Images" | "Text" | "Archives" | "Other";

const extensionCategories: Record<string, Category> = {
    ".pdf": "Documents",
    ".doc": "Documents",
    ".docx": "Documents",
    ".jpg": "Images",
    ".jpeg": "Images",
    ".png": "Images",
    ".gif": "Images",
    ".txt": "Text",
    ".md": "Text",
    ".zip": "Archives",
    ".rar": "Archives",
    ".7z": "Archives"
};


try {
    await inspectDirectory(targetDirectory);
} catch (error) {
    if (hasErrorCode(error)) {
        switch (error.code) {
            case "ENOENT":
                console.error("Error: Directory does not exist.");
                break;

            case "EACCES":
                console.error("Error: Permission denied.");
                break;

            case "ENOTDIR":
                console.error("Error: The supplied path is not a directory.");
                break;

            default:
                console.error("Error: Unable to access directory.");
        }
    } else {
        console.error("An unexpected error occurred.");
    }

    process.exitCode = 1;
}
