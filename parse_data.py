import re
import json

def parse_dataset(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Split by double newlines or similar structure
    blocks = re.split(r'\n\s*\n', content.strip())
    
    questions = []
    
    for block in blocks:
        if not block.strip():
            continue
            
        # Parse lines
        lines = block.strip().split('\n')
        if len(lines) < 2:
            continue
            
        myth_line = lines[0]
        fact_line = lines[1]
        
        # Extract Myth
        # "MYTH 1: ..."
        myth_match = re.match(r'MYTH \d+: (.*)', myth_line)
        if not myth_match:
            continue
        question_text = myth_match.group(1).strip()
        
        # Extract Fact
        # "FACT: False. ..." or "FACT: True! ..."
        # Note: Some lines might be wrapped, but let's assume they are single lines based on the file.
        
        is_true = "True" in fact_line[:15] # Check start of line for True/False
        
        # Extract Explanation
        # Remove "FACT: False. " or "FACT: True! "
        # Basic split
        parts = fact_line.split(' ', 2)
        # Often ["FACT:", "False.", "Rest..."]
        
        # Better robust extraction:
        # Find first dot or !
        explanation = fact_line
        if is_true:
            match = re.search(r'FACT: True[!.] (.*)', fact_line)
            if match:
                explanation = match.group(1)
        else:
            match = re.search(r'FACT: False\. (.*)', fact_line)
            if match:
                explanation = match.group(1)
                
        questions.append({
            "hindi": "", # Placeholder
            "english": question_text,
            "answer": is_true, # This is the TRUTH of the FACT line. 
            # WAIT! The game is "Sahi ya Galat". 
            # If the card says "MYTH: ...", and the user says "False" (Galat), they are correct.
            # If the statement is a MYTH, the statement is FALSE.
            # If the statement is a FACT (True!), the statement is TRUE.
            # Only MYTH 35, 36, 40, 41, 42 seem to be TRUE.
            
            # So "answer" property in JS should represent if the STATEMENT is True or False.
            # If text is "If you touch acha, it rots", that statement is False.
            # So `answer: false`.
            "fact": explanation
        })
        
    return questions

questions = parse_dataset('/Users/shibamroy/Desktop/SahiGalat/dataset.txt')
print(json.dumps(questions, indent=4))
