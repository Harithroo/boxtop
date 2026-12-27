ALTER TABLE `items` ADD `spaces` int DEFAULT 1 NOT NULL;--> statement-breakpoint
UPDATE `items` SET `spaces`=2 WHERE `name` IN ('Rose-gold watch','Silver watch','Men''s perfume','Body spray','Body mist','Sesame cookies','Iced coffee','Iced tea','Long-stem rose');--> statement-breakpoint
UPDATE `items` SET `spaces`=3 WHERE `name` IN ('Crochet bunny','Photo frame');--> statement-breakpoint
UPDATE `items` SET `spaces`=4 WHERE `name` IN ('Teddy bear');--> statement-breakpoint
UPDATE `builder_sizes` SET `capacity`=6 WHERE `name`='Small' AND `capacity`=4;--> statement-breakpoint
UPDATE `builder_sizes` SET `capacity`=12 WHERE `name`='Medium' AND `capacity`=7;--> statement-breakpoint
UPDATE `builder_sizes` SET `capacity`=20 WHERE `name`='Large' AND `capacity`=12;
