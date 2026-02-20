function analyzeCombination(medicines) {

    let warnings = [];
    let combinedExplanation = "";

    const classes = medicines.map(m => m.drugClass);
    const allUses = medicines.flatMap(m => m.usedFor);

    // Duplicate Drug Class Warning
    const duplicateClasses = classes.filter(
        (item, index) => classes.indexOf(item) !== index
    );

    if (duplicateClasses.length > 0) {
        warnings.push("Some medicines belong to the same drug class. Possible duplication risk.");
    }

    // Duplicate Symptom Warning
    const duplicateUses = allUses.filter(
        (item, index) => allUses.indexOf(item) !== index
    );

    if (duplicateUses.length > 0) {
        warnings.push("Multiple medicines are treating the same symptom: " + [...new Set(duplicateUses)].join(", "));
    }

    // Generate Combined Explanation
    combinedExplanation = medicines.map(m =>
        `${m.name} (${m.drugClass}) works by ${m.mechanism}. It helps in treating ${m.usedFor.join(", ")}.`
    ).join(" ");

    combinedExplanation += " Together, these medicines contribute to comprehensive treatment of the condition.";

    return {
        combinedExplanation,
        warnings
    };
}

module.exports = analyzeCombination;
